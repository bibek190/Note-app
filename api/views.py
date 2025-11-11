from django.shortcuts import render
from rest_framework import viewsets,generics,serializers,permissions
from .models import Note
from .serializers import NoteSerializer
from django.contrib.auth.models import User
from .serializers import RegisterSerializer



# Create your views here.
class NoteViewSet(viewsets.ModelViewSet):
    queryset = Note.objects.all().order_by("-created_at")
    serializer_class = NoteSerializer
    
class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]