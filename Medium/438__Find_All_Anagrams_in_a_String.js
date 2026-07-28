
class Solution {
    public List<Integer> findAnagrams(String s, String p) {
        int wSize=p.length();
        List<Integer>list=new ArrayList<>();
        int []sArr=new int[36];
        int []pArr=new int[36];
        for(int i=0;i<wSize;i++){
            pArr[p.charAt(i)-'a']++;
        }

        for(int i=0;i<s.length();i++){
            sArr[s.charAt(i)-'a']++;
            if(i>=wSize){
                sArr[s.charAt(i-wSize)-'a']--;
            }