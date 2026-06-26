from django.urls import path
from .import views
 
urlpatterns = [
    path("Register/" , views.CreateuserApiView.as_view()),
    path("posts/",views.CreateuserpostApiView.as_view()),
    path('comment/',views.CommentApisection.as_view()),
    path('postlist/',views.PostlistApiview.as_view()),
]