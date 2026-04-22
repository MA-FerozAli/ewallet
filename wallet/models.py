from django.db import models

# Create your models here.
class User(models.Model):
    name=models.CharField(max_length=100)
    email=models.EmailField(unique=True)
    balance=models.DecimalField(
        max_digits=10 ,decimal_places=2 ,default=1000
    )
    def __str__(self):
        return f'{self.name} : (${self.balance})'

class Transaction(models.Model):
    sender=models.ForeignKey(User,on_delete=models.CASCADE,related_name='sent')
    receiver=models.ForeignKey(User,on_delete=models.CASCADE,related_name="received")    
    amount=models.DecimalField(max_digits=10,decimal_places=2)
    created_at=models.DateTimeField(auto_now_add=True)
    def __str__(self):
        return f"{self.sender.name} -{self.receiver.name} :(${self.amount})"    