Console.WriteLine("Hello, World!");
Console.WriteLine("Welcome to OOP Practice!");

Car myCar = new bmw
{
    Make = "BMW",
    Model = "X5",
    Year = 2022,
    Series = "M"
};

myCar.Start();
((bmw)myCar).DisplayInfo();
myCar.Stop();


class Car
{
    private string rcNumber;

    public string RcNumber

    {

        get { return rcNumber; }

        set { rcNumber = value; }

    }

    public string Make { get; set; }
    public string Model { get; set; }
    public int Year { get; set; }


    public void Start()
    {
        Console.WriteLine("The car has started.");
    }

    public void Stop()
    {
        Console.WriteLine("The car has stopped.");
    }
}

class bmw : Car
{
    public string Series { get; set; }
    public bmw()
    {
        RcNumber = "BMW12345";
    }

    public void DisplayInfo()
    {
        Console.WriteLine($"Make: {Make}, Model: {Model}, Year: {Year}, Series: {Series}, RC Number: {RcNumber}" );
    }
}

