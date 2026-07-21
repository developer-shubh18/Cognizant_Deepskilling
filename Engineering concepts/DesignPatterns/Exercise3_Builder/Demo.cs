namespace EngineeringConcepts.DesignPatterns.Exercise3_Builder;

public static class Demo
{
    public static void Run()
    {
        Console.WriteLine("== Design Patterns Exercise 3: Builder Pattern ==");

        Computer officePc = new Computer.Builder()
            .SetCpu("Intel i5")
            .SetRam("16GB")
            .SetStorage("512GB SSD")
            .Build();

        Computer gamingPc = new Computer.Builder()
            .SetCpu("Intel i9")
            .SetRam("32GB")
            .SetStorage("2TB NVMe SSD")
            .SetGpu("NVIDIA RTX 4080")
            .SetWifi(true)
            .Build();

        Console.WriteLine("Office PC: " + officePc);
        Console.WriteLine("Gaming PC: " + gamingPc);
        Console.WriteLine();
    }
}
