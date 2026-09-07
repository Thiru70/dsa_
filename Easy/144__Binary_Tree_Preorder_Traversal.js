
    }
    static void traversal (TreeNode root,List<Integer>lst){
        if(root==null){
            return;
        }
        lst.add(root.val);
        traversal(root.left,lst);
        traversal(root.right,lst);
    }
}