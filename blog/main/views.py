from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.generics import ListAPIView ,ListCreateAPIView ,RetrieveUpdateDestroyAPIView
from django.contrib.auth.models import User
from .serializers import SerializersUser , SerializersComment ,SerializersUserpost
from .models import UserPosts , Comment
from rest_framework.permissions import IsAuthenticated , AllowAny
from rest_framework.response import Response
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
    permission_classes = [IsAuthenticated]

    def post(self, request, *args, **kwargs):
        print(request.data)
        serializer =  SerializersUserpost(data =self.request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(owner = self.request.user)
        return Response(serializer.data)

    def perform_create(self, serializer):
        print(self.request.user)
        if serializer.is_valid():
            serializer.save(owner = self.request.user)
    
class OnlyUserpostApiView(ListAPIView):
    queryset = UserPosts.objects.all()
    serializer_class = SerializersUserpost
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        objec = UserPosts.objects.filter(owner= self.request.user)
        return objec

            
class CommentApisection(ListCreateAPIView):
    queryset = Comment.objects.all()
    serializer_class = SerializersComment
    permission_classes = [IsAuthenticated]

    def get_post(self):
        return UserPosts.objects.get(id=self.kwargs['pk'])
    
    def post(self, request, *args, **kwargs):
        print(self.request.data)
        serializer =  SerializersComment(data =self.request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(owner = self.request.user, userposts=self.get_post())
        return Response(serializer.data)

class Commentapilist(ListCreateAPIView):
    queryset = Comment.objects.all()
    serializer_class = SerializersComment
    permission_classes = [IsAuthenticated]

    def get_object(self):
        obj =  UserPosts.objects.get(id=self.kwargs['pk'])
        com = Comment.objects.get( userposts = obj )
        return com
    
class PostlistApiview(ListAPIView):
    queryset =  UserPosts.objects.all()
    serializer_class = SerializersUserpost
    def get_queryset(self):
        posts = UserPosts.objects.all()
        return posts
    
class UpdatedeletApiview(RetrieveUpdateDestroyAPIView):
    queryset = UserPosts.objects.all()
    serializer_class = SerializersUserpost
    permission_classes = [IsAuthenticated]
    def get_object(self):
        obje =  UserPosts.objects.get(id = self.kwargs['pk'])
        return obje
    def delete(self, request, *args, **kwargs):
        obj = self.get_object()
        obj.delete()
        lists = UserPosts.objects.all()
        serializer = SerializersUserpost(lists,many=True)
        return Response(
            serializer.data
        )

    