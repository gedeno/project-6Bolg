from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.generics import ListAPIView ,ListCreateAPIView ,RetrieveUpdateDestroyAPIView
from django.contrib.auth.models import User
from .serializers import serializersUser , serializersComment ,serializersUserpost
from .models import UserPosts , Comment
from rest_framework.permissions import IsAuthenticated
# Create your views here.


class CreateuserApiView(ListCreateAPIView):
    queryset = User.objects.all()
    serializer_class = serializersUser
    
    def post(self, request, *args, **kwargs):
        print(request.data)
        return super().post(request, *args, **kwargs)
class CreateuserpostApiView(ListCreateAPIView):
    queryset = UserPosts.objects.all()
    serializer_class = serializersUserpost
    def perform_create(self, serializer):
        if serializer.is_valid():
            serializer.save(owner = self.request.user)
            print(self.request.user)
class CommentApisection(ListCreateAPIView):
    queryset = Comment.objects.all()
    serializer_class = serializersComment
    def perform_create(self, serializer):
        if serializer.is_valid():
            serializer.save(owner = self.request.user)
            print(self.request.user)