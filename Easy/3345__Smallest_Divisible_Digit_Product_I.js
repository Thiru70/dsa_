
        while(num>0){
            product*=num%10;
            num/=10;
            if(product==0){
                break;
            }
        }
        return product % t ==0;
    }
}