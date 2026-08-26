
class Solution {
    public String shortestBeautifulSubstring(String s, int k) {
        int n=s.length();
        String ans="";
        int i=0;
        int ones=0;
        for(int j=0;j<n;j++){
            if(s.charAt(j)=='1'){
                ones++;
            }
            while(ones>k){
                if(s.charAt(i)=='1'){
                    ones--;
                }