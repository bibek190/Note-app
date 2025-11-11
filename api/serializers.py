from rest_framework import serializers
from .models import Note
from django.contrib.auth.models import User

class NoteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Note
        fields = "__all__"
        
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    
    class Meta:
        model= User
        fields=["id",'username','password']
        
    
    def create(self,validated_data):
        user = User(username = validated_data["username"])
        user.set_password(validated_data["password"])
        user.save()
        return user