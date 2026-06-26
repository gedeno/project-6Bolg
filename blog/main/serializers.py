from rest_framework import serializers
from .models import UserPosts , Comment
from django.contrib.auth.models import User

class SerializersUserpost(serializers.ModelSerializer):
    class Meta:
        model = UserPosts
        fields = "__all__"
        extra_kwargs =  {'owner' : {'write_only':True}}
class SerializersComment(serializers.ModelSerializer):
    class Meta:
        model = Comment
        fields = ["usercomment" , "userposts" , "owner"]

class SerializersUser(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id" , 'username' , "password"]
        extra_kwargs =  {'password' : {'write_only':True}}
    def create(self , validated_data):
        user = User.objects.create_user(**validated_data)
        return user