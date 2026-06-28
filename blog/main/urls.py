from django.urls import path
from .import views
 
urlpatterns = [
    path("Register/" , views.CreateuserApiView.as_view()),
    path("posts/",views.CreateuserpostApiView.as_view()),
    path('comment/<int:pk>/',views.CommentApisection.as_view()),
    path('postlist/',views.PostlistApiview.as_view()),
    path('update/<int:pk>/' ,views.UpdatedeletApiview.as_view() ),
    path('Userpost/',views.OnlyUserpostApiView.as_view()),
    path('commentlist/<int:pk>/',views.Commentapilist.as_view()),
]