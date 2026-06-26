from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.generics import ListAPIView ,ListCreateAPIView ,RetrieveUpdateDestroyAPIView
from django.contrib.auth.models import User
from .serializers import SerializersUser , SerializersComment ,SerializersUserpost
from .models import UserPosts , Comment
from rest_framework.permissions import IsAuthenticated , AllowAny
# Create your views here.


class CreateuserApiView(ListCreateAPIView):
    queryset = User.objects.all()
    serializer_class = SerializersUser
    permission_classes = [AllowAny]
    def post(self, request, *args, **kwargs):
        print(request.data)
        return super().post(request, *args, **kwargs)
class CreateuserpostApiView(ListCreateAPIView):
    queryset = UserPosts.objects.all()
    serializer_class = SerializersUserpost
    permission_classes = [AllowAny]
    def perform_create(self, serializer):
        if serializer.is_valid():
            serializer.save(owner = self.request.user)
            print(self.request.user)
class CommentApisection(ListCreateAPIView):
    queryset = Comment.objects.all()
    serializer_class = SerializersComment
    #ermission_classes = [AllowAny]
    def perform_create(self, serializer):
        if serializer.is_valid():
            serializer.save(owner = self.request.user)
            print(self.request.user)
class PostlistApiview(ListAPIView):
    queryset =  UserPosts.objects.all()
    serializer_class = SerializersUserpost
    def get_queryset(self):
        posts = UserPosts.objects.all()
        return posts