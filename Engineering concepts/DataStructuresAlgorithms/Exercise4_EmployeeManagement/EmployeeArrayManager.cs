namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise4_EmployeeManagement;

/*
 * Array representation in memory:
 *   An array is a contiguous block of memory where each element occupies
 *   a fixed-size slot. Because slots are contiguous and fixed-size, the
 *   address of element[i] can be computed directly as
 *   base_address + (i * element_size), which is why indexed access is
 *   O(1). The trade-off is that arrays have a fixed capacity: growing
 *   past that capacity requires allocating a new, larger array and
 *   copying every element over - an O(n) operation.
 */

public class EmployeeArrayManager
{
    private Employee?[] _employees;
    private int _count;

    public EmployeeArrayManager(int capacity = 4)
    {
        _employees = new Employee?[capacity];
        _count = 0;
    }

    /// <summary>Time complexity: O(1) amortized (O(n) on the rare resize).</summary>
    public void Add(Employee employee)
    {
        if (_count == _employees.Length)
        {
            // Array is full: resize (double capacity) - O(n) copy
            Array.Resize(ref _employees, _employees.Length * 2);
        }

        _employees[_count] = employee;
        _count++;
    }

    /// <summary>Time complexity: O(n) - must scan until found.</summary>
    public Employee? Search(int employeeId)
    {
        for (int i = 0; i < _count; i++)
        {
            if (_employees[i]!.EmployeeId == employeeId)
                return _employees[i];
        }
        return null;
    }

    /// <summary>Time complexity: O(n) - visits every element.</summary>
    public void Traverse(Action<Employee> action)
    {
        for (int i = 0; i < _count; i++)
            action(_employees[i]!);
    }

    /// <summary>Time complexity: O(n) - find, then shift subsequent elements left.</summary>
    public bool Delete(int employeeId)
    {
        for (int i = 0; i < _count; i++)
        {
            if (_employees[i]!.EmployeeId == employeeId)
            {
                for (int j = i; j < _count - 1; j++)
                    _employees[j] = _employees[j + 1];

                _employees[_count - 1] = null;
                _count--;
                return true;
            }
        }
        return false;
    }

    public int Count => _count;
}
