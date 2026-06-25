from django.db import models
from django.contrib.auth.models import User
# Create your models here.
class UserPosts(models.Model):
    image = models.ImageField(upload_to='photos/')
    discription = models.CharField(max_length=200)
    owner = models.ForeignKey(
        User,
        on_delete= models.CASCADE ,
        related_name='posts')
    likes = models.ManyToManyField(
        User , 
        related_name = 'liked_posts'
        )
class Comment(models.Model):
    usercomment = models.CharField(max_length=200)
    owner = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='comments'
    )
    userposts = models.ForeignKey(
        UserPosts,
        on_delete=models.CASCADE,
        related_name='comments'
    )