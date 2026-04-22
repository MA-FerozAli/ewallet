from django.shortcuts import render
from django.db import transaction
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import User ,Transaction
from .serializers import UserSerializer,TranscationSerializer
from decimal import Decimal

# Create your views here.
# list all users
class UserListView(APIView):
    def get(self,request):
        users =User.objects.all()
        serializer=UserSerializer(users,many=True)
        return Response(serializer.data)

#transfer credits
class TransferView(APIView):
    def post(self,request):
        sender_id=request.data.get('sender_id')
        receiver_id=request.data.get('receiver_id')
        amount=request.data.get('amount')

        if not all([sender_id,receiver_id,amount]):
            return Response(
                {'error':'sender_id,receiver_id,amount are required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        try:
            amount = float(amount)
        except ValueError:
          return Response(
                {'error':'amount must be a number'}
                ,status=status.HTTP_400_BAD_REQUEST
            )    
        if amount<= 0:
            return Response(
                {'error':'amount will not negative and zero'},
                status=status.HTTP_400_BAD_REQUEST
            )
        if sender_id == receiver_id :
            return Response({'error':'you cannot sent amount yourself'},
            status=status.HTTP_400_BAD_REQUEST)
            #user exit or not
        try:
            sender=User.objects.get(id=sender_id)
            receiver=User.objects.get(id=receiver_id)
        except User.DoesNotExist :
            return Response(
                {'error':"user not fount"},
                status=status.HTTP_404_NOT_FOUND
        )
        
        if sender.balance < amount:
            return Response(
                {'error':"Insufficent balance",'your balance ':sender.balance,
                'amount requested':amount},status=status.HTTP_400_BAD_REQUEST
            )
        
        try :
            with transaction.atomic():
                decimal_amount=Decimal(str(amount))
                sender.balance -=  decimal_amount
                receiver.balance +=  decimal_amount
                sender.save()
                receiver.save()

                #record
                txn= Transaction.objects.create(
                    sender=sender,
                    receiver=receiver,
                    amount=amount
                )
        except Exception as e:
            return  Response(
                {'error':f"{str(e)} Transaction Failed Please try again."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
        #success msg
        return Response(
            {
                'message':'     Transfer Successful',
                'transaction_id':txn.id,
                'sender':{
                    'name':sender.name,
                    'new Balance':sender.balance
                },
                'receiver':{
                    'name':receiver.name,
                    'new Balance':receiver.balance
                },
            },status=status.HTTP_200_OK
        )

class TransactionHistoryView(APIView):
    def get(self,request,user_id):
        sent =Transaction.objects.filter(
            sender_id=user_id).order_by('-created_at')
        received =Transaction.objects.filter(receiver_id=user_id).order_by('-created_at')
        return Response({
            'sent':TranscationSerializer(sent, many=True).data,
            'received':TranscationSerializer(received ,many=True).data,

        })