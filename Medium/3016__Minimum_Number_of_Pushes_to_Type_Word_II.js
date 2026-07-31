
class Solution {
    public int minimumPushes(String word) {
        int []freq=new int [26];
        for(char c:word.toCharArray()){
            freq[c-'a']++;
        }

        Arrays.sort(freq);
        int []sortedFreq=new int [26];
        for(int i=0;i<26;i++){
            sortedFreq[i]=freq[25-i];
        }

        int total=0;