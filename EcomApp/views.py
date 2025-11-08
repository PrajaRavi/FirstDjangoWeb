from django.http import HttpResponse
from django.shortcuts import render,redirect
from django.contrib.auth.models import User
from django.contrib.auth import authenticate,login,logout
from django.contrib import messages
def Home_page(request):
  return render(request,"Home_Page.html",{'user':request.user})
def SignUP(request):
  if(request.method=='POST'):
    username=request.POST.get("username")
    email=request.POST.get("email")
    password=request.POST.get("password")
    my_user=User.objects.create_user(username,email,password)
    my_user.save()
    # my_user.save()
    return redirect("login")
  
  return render(request,'signup.html')  
def login1(request):
  if(request.method=="POST"):
      username=request.POST.get("username")
      email=request.POST.get("email")
      password=request.POST.get("password")
      
      user=authenticate(request,username=username,password=password)
      if(user is not None):
         login(request,user)
         messages.success(request,"Login successfully")
         return redirect("Home_page")

         
      else:
         messages.error(request,"Invalid credential")
         print("Error ocured login ")   
      
  return render(request,'login.html')  
def logout1(request):
   logout(request)
  #  messages.success(request,"Logout successfully")
   return redirect("Home_page")
def productadmin(request):
   return render(request,"ProductAdmin.html")