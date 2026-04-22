from django.core.management.base import BaseCommand
from wallet.models import User

class Command(BaseCommand):
    def handle(self,*args,**kwargs):
        User.objects.all().delete()
        users=[
            {'name':"ali" , 'email':"ali@email.com",'balance':12002},
            {'name':"ahmed" , 'email':"ahmed@email.com",'balance':1200},
            {'name':"feroz" , 'email':"feroz@email.com",'balance':120},
            {'name':"asif" , 'email':"asif@email.com",'balance':900},
        ]
        for u in users:
            User.objects.create(**u)
        self.stdout.write('User seeded')    