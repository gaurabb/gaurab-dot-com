<<*This is stupid to write my own implementation of stack when .Net framework provides inbuilt structures to do the same. But just checking if things can be done the C++ way*.>>

The steps will be like this:

1\. Create a class, structNode, that will represent the linked list node that will be the stack item. The node should have containers for data as well as pointers to the next item in the stack.

2\. Create a second class that will define the PUSH and the POP methods. The PUSH method will create the new node and add the node to the front of the linked list. Note that in a stack the last item added is the first item removed. Also make sure that the PUSH method updates the NEXT field of the class structNode as follows:

i. if the node is the first item in the stack then NEXT==NULL

ii. if the node is added to a stack that already contains items then  make sure that the NEXT field is updated to point to the CURRENT top node; that is the node that was the top node before we added this node.

3\. The second class should also contain the Pop() method to return/display the stack item that is currently at the top. You should ensure that a check for an empty stack is done before you try to pop a value. In this operation also the NEXT item needs to be updated as below:

i. set tempObjNode = currentTopNode;

ii. set currentTopNode = currentTopNode.NEXT;

iii.return tempObj;

A sample code will look like:

using System;  
using System.IO;

public class structNode  
{  
    protected int data;

    protected structNode nextNode;

    public structNode NextNode  
    {  
        set{nextNode = value;}  
        get{return nextNode;}  
    }

    public int NodeData  
    {  
        set{data=value;}  
        get{return data;}  
    }

    public structNode(structNode nextStackNode, int stackData)  
    {  
        NodeData=stackData;  
        NextNode = nextStackNode;  
    }  
}

public class NStack  
{  
    public structNode Push(structNode objNode, int data)  
    {

        Console.WriteLine(“Create a new Node for the stack.\\n”);  
        structNode \_elementN = new structNode(null, 0);  
        \_elementN.NodeData = data;     
        Console.WriteLine(“The node is now ready. Check if this is the first node in the stack Linked list.\\n”);  
        if(objNode == null)     
        {  
            Console.WriteLine(“Yes. This is the first node of the stack Linked list.\\n”);  
            \_elementN.NextNode = null;  
            return \_elementN;  
        }  
        else  
        {  
            Console.WriteLine(“Inserting the new node.\\n”);  
            \_elementN.NextNode = objNode;  
            Console.WriteLine(“Node inserted successfully!!!!!”);  
            return \_elementN;             
        }

    }

    public structNode Pop(structNode objNode)  
    {  
        Console.WriteLine(“In Pop Method. Check if the stack is empty…”);  
        if(objNode == null)  
        {  
            throw new InvalidOperationException(“The stack is empty!”);  
        }  
        if(objNode.NextNode == null)  
        {  
            Console.WriteLine(“This is the last node of the stack\\n”);  
            Console.WriteLine(“:{0}”, objNode.NodeData);     
            objNode = null;  
        }  
        else  
        {  
            Console.WriteLine(“:{0}”, objNode.NodeData);  
            objNode = objNode.NextNode;  
        }  
        return objNode;  
    }

}

class mainController  
{  
    static void Main()  
    {  
        NStack objNStack = new NStack();  
        structNode objstructNode = null;     
        int intChoice = 0;  
        do  
        {  
            Console.WriteLine(“Enter the Choice.\\n”);  
            intChoice = Convert.ToInt32(Console.ReadLine());  
            switch(intChoice)  
            {  
            case 1:  
                Console.WriteLine(“Enter Stack Data:\\t”);  
                int intCounter = Convert.ToInt32(Console.ReadLine());  
                objstructNode  = objNStack.Push(objstructNode, intCounter); break;

            case 2: if(objstructNode != null)  
                {  
                    objstructNode = objNStack.Pop(objstructNode);  
                }  
                break;  
            case 3: break;  
            }  
        }while(intChoice!=3);  
    }  
}
