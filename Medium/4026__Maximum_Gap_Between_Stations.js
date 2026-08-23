
        for(int i=n-1;i>=0;i--){
            latest[i]=j=station.lastIndexOf(skill.charAt(i),j-1);
        }

        int res=0;
        for(int i=0;i<n-1;i++){
            res=Math.max(res,latest[i+1]-earliest[i]);
        }
        return res;
    }
}