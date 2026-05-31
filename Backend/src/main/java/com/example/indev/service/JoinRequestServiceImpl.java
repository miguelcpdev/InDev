package com.example.indev.service;

import com.example.indev.api.model.JoinResponse;
import com.example.indev.api.model.RequestOperation;
import com.example.indev.controller.transformer.JoinRequestTransformer;
import com.example.indev.domain.Project;
import com.example.indev.domain.ProjectJoinRequest;
import com.example.indev.domain.RequestStatus;
import com.example.indev.domain.userAuth.User;
import com.example.indev.exceptions.IllegalOperationException;
import com.example.indev.exceptions.RequestNotFoundException;
import com.example.indev.exceptions.UserMismatchException;
import com.example.indev.exceptions.UserNotOwnerException;
import com.example.indev.repository.JoinRequestRepository;
import com.example.indev.repository.ProjectRepository;
import com.example.indev.service.userAuthServices.UserService;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JoinRequestServiceImpl implements JoinRequestService {
    @Autowired
    JoinRequestRepository joinRequestRepository;
    @Autowired
    ProjectRepository projectRepository;
    @Autowired
    JoinRequestTransformer joinRequestTransformer;
    @Autowired
    UserService userService;
    @Autowired
    ProjectService projectService;

    @Override
    @Transactional
    public JoinResponse requestToJoin(Long projectId, Long userId) {
        User user = userService.getAuthenticated();
        if(!user.getId().equals(userId)){
            throw  new UserMismatchException(userId.toString());
        }
        Project project = projectService.findByProjectId(projectId);
        if(project.getMembers().stream().anyMatch(u-> u.getId().equals(user.getId()))){
            throw  new IllegalOperationException("Already a member");
        }
        if(joinRequestRepository.existsByRequesterAndProjectAndStatus(user, project, RequestStatus.PENDING)){
            throw new IllegalOperationException("Request already sent");
        }
        ProjectJoinRequest joinRequest = new ProjectJoinRequest();
        joinRequest.setRequester(user);
        joinRequest.setProject(project);
        joinRequest.setStatus(RequestStatus.PENDING);
        joinRequestRepository.save(joinRequest);
        return joinRequestTransformer.toJoinResponse(joinRequest);
    }

    @Override
    public List<JoinResponse> getRequests(Long projectId, Long userId) {
        User user = userService.getAuthenticated();
        if(!user.getId().equals(userId)){
            throw  new UserMismatchException(userId.toString());
        }
        Project project = projectService.findByProjectId(projectId);
        if (!project.getOwner().getId().equals(user.getId())) {
            throw new UserNotOwnerException(userId.toString());
        }
        List<ProjectJoinRequest> requests = joinRequestRepository.findByProjectAndStatus(project, RequestStatus.PENDING);
        return joinRequestTransformer.toJoinResponseList(requests);
    }

    @Override
    public List<JoinResponse> getRequestsByUserId(Long userId) {
        User user = userService.getAuthenticated();
        if(!user.getId().equals(userId)){
            throw new UserMismatchException(userId.toString());
        }
        List<ProjectJoinRequest> requests = joinRequestRepository.findAllByRequester(user);
        return joinRequestTransformer.toJoinResponseList(requests);
    }

    @Override
    @Transactional
    public void handleJoinRequest(RequestOperation operation) {
        switch (operation.getOperation()){
            case ACCEPT:
                acceptRequest(operation.getId(), operation.getUserId());
                break;
            case REJECT:
                rejectRequest(operation.getId(), operation.getUserId());
                break;
        }
    }


    @Transactional
    private void acceptRequest(Long requestId, Long userId){
        User user = userService.getAuthenticated();
        if(!user.getId().equals(userId)){
            throw  new UserMismatchException(userId.toString());
        }
        ProjectJoinRequest request = findByIdAndStatus(requestId, RequestStatus.PENDING);
        Project project = request.getProject();

        if(!user.getId().equals(project.getOwner().getId())){
            throw  new UserNotOwnerException(user.getId().toString());
        }
        if(project.getOwner().getId().equals(request.getRequester().getId())){
            throw  new IllegalOperationException("Owner cannot request to join");
        }
        if(project.getMembers().stream().anyMatch(u-> u.getId().equals(request.getRequester().getId()))){
            throw  new IllegalOperationException("Already a member");
        }
        project.getMembers().add(request.getRequester());
        request.setStatus(RequestStatus.ACCEPTED);
        projectRepository.save(project);
        joinRequestRepository.save(request);
    }


    @Transactional
    private void rejectRequest(Long requestId, Long userId){
        User user = userService.getAuthenticated();
        if(!user.getId().equals(userId)){
            throw  new UserMismatchException(userId.toString());
        }
        ProjectJoinRequest request = findByIdAndStatus(requestId, RequestStatus.PENDING);
        Project project = request.getProject();
        if(!user.getId().equals(project.getOwner().getId())){
            throw  new UserNotOwnerException(user.getId().toString());
        }
        request.setStatus(RequestStatus.REJECTED);
        joinRequestRepository.save(request);
    }


    private ProjectJoinRequest findByIdAndStatus(Long requestId, RequestStatus status){
        return joinRequestRepository.findByIdAndStatus(requestId, status).orElseThrow(()-> new RequestNotFoundException(requestId.toString()));
    }
}
