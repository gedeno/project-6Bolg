from rest_framework import serializers
from .models import UserPosts , Comment
from django.contrib.auth.models import User

class SerializersUserpost(serializers.ModelSerializer):
    class Meta:
        model = UserPosts
        fields = "__all__"
        extra_kwargs =  {'owner' : {'read_only':True},'likes' : {'read_only':True}}
class SerializersComment(serializers.ModelSerializer):
    owner = serializers.StringRelatedField()
    class Meta:
        model = Comment
        fields = ["usercomment" , "userposts" , "owner"]
        extra_kwargs =  {'owner' : {'read_only':True},'userposts' : {'read_only':True}}

class SerializersUser(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id" , 'username' , "password"]
        extra_kwargs =  {'password' : {'write_only':True}}
    def create(self , validated_data):
        user = User.objects.create_user(**validated_data)
        return user
    