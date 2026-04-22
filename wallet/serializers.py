from rest_framework import serializers
from .models import User ,Transaction

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model= User
        fields=[
            'id','name','email','balance'
        ]

class TranscationSerializer(serializers.ModelSerializer):
      sender_name=serializers.CharField(source="sender.name",read_only=True)
      receiver_name=serializers.CharField(source="receiver.name",read_only=True)
      class Meta:
        model= Transaction
        fields =[
            'id','sender','sender_name','receiver','receiver_name','amount','created_at'
        ]