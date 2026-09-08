
 */
class Solution {
    public List<Integer> postorderTraversal(TreeNode root) {
        List<Integer> ans=new LinkedList<>();
        traversal(root,ans);
        return ans;
    }
    static void traversal(TreeNode root,List<Integer>lst){
        if(root==null){
            return;
        }
        traversal(root.left,lst);
        traversal(root.right,lst);
        lst.add(root.val);
    }