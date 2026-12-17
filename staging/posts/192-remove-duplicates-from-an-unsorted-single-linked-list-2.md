void SLList::removeDuplicates()  
{  
    if(header)  
    {  
        Node \*temp, \*curChkNode, \*last;  
        temp=curChkNode=header;  
        int curVal=0, length=0, counter=0;  
        length=sllLength();  
        cout<<"\\nThe length of the list is:\\t"<<length;  
        while(counter!=length && curChkNode)  
        {  
            temp=curChkNode->next;  
            curVal=curChkNode->data;  
            while(temp)  
            {  
                if(curVal==temp->data)  
                {  
                    cout<<"\\nA DUPLICATE IS PRESENT FOR:\\t"<<curVal;  
                    last->next=temp->next;  
                }  
                last=temp;  
                temp=temp->next;  
            }  
            curChkNode=curChkNode->next;  
            counter++;  
        }     
    }  
    else  
    {  
        cout<<"\\nThe list is empty\\n";  
    }  
    return;  
}
