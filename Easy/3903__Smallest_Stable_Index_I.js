
                mn=Math.min(mn,nums[j]);
            }

            if(mx-mn<=k){
                return i;
            }
        }
        return -1;
    }
}