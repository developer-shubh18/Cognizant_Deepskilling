namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise5_TaskManagement;

/*
 * Linked list types:
 *
 *   Singly Linked List: Each node holds data plus a reference to the
 *     NEXT node only. Traversal is one-directional (head -> tail).
 *     Less memory per node than a doubly linked list.
 *
 *   Doubly Linked List: Each node holds a reference to both the NEXT
 *     and PREVIOUS node, allowing traversal in either direction and
 *     O(1) removal of a node once you have a reference to it (no need
 *     to find its predecessor). Uses more memory per node.
 *
 * This exercise implements a Singly Linked List, as requested.
 */

public class TaskNode
{
    public TaskItem Value { get; }
    public TaskNode? Next { get; set; }

    public TaskNode(TaskItem value)
    {
        Value = value;
    }
}

public class TaskLinkedList
{
    private TaskNode? _head;
    private int _count;

    public int Count => _count;

    /// <summary>Add to the end. Time complexity: O(n) (must walk to the tail).</summary>
    public void Add(TaskItem task)
    {
        var newNode = new TaskNode(task);

        if (_head is null)
        {
            _head = newNode;
        }
        else
        {
            var current = _head;
            while (current.Next is not null)
                current = current.Next;

            current.Next = newNode;
        }

        _count++;
    }

    /// <summary>Time complexity: O(n).</summary>
    public TaskItem? Search(int taskId)
    {
        var current = _head;
        while (current is not null)
        {
            if (current.Value.TaskId == taskId)
                return current.Value;

            current = current.Next;
        }
        return null;
    }

    /// <summary>Time complexity: O(n).</summary>
    public void Traverse(Action<TaskItem> action)
    {
        var current = _head;
        while (current is not null)
        {
            action(current.Value);
            current = current.Next;
        }
    }

    /// <summary>Time complexity: O(n) (must find the node and its predecessor).</summary>
    public bool Delete(int taskId)
    {
        if (_head is null) return false;

        if (_head.Value.TaskId == taskId)
        {
            _head = _head.Next;
            _count--;
            return true;
        }

        var current = _head;
        while (current.Next is not null)
        {
            if (current.Next.Value.TaskId == taskId)
            {
                current.Next = current.Next.Next;
                _count--;
                return true;
            }
            current = current.Next;
        }

        return false;
    }
}
