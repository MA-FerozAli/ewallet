from django.urls import path
from .views import TransactionHistoryView,TransferView,UserListView
urlpatterns =[
    path('users/',UserListView.as_view(),name="ListofUsers"),
    path('transfer/',TransferView.as_view(),name="Transfer"),
    path('history/<int:user_id>/',TransactionHistoryView.as_view(),name="History"),
]