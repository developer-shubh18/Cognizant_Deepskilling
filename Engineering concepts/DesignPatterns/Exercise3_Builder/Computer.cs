namespace EngineeringConcepts.DesignPatterns.Exercise3_Builder;

/*
 * Builder Pattern
 * ----------------
 * Separates the construction of a complex object (with many optional
 * parts) from its representation, so the same construction process can
 * create different configurations. Avoids "telescoping constructors"
 * (many overloaded constructors for every combination of parameters).
 */

public class Computer
{
    public string Cpu { get; }
    public string Ram { get; }
    public string Storage { get; }
    public string? Gpu { get; }
    public bool HasWifi { get; }

    // Private constructor: a Computer can only be created via its Builder.
    private Computer(Builder builder)
    {
        Cpu = builder.CpuValue;
        Ram = builder.RamValue;
        Storage = builder.StorageValue;
        Gpu = builder.GpuValue;
        HasWifi = builder.HasWifiValue;
    }

    public override string ToString()
    {
        var gpuText = Gpu is null ? "Integrated graphics" : Gpu;
        return $"CPU: {Cpu}, RAM: {Ram}, Storage: {Storage}, GPU: {gpuText}, WiFi: {(HasWifi ? "Yes" : "No")}";
    }

    public class Builder
    {
        internal string CpuValue { get; private set; } = "Unspecified CPU";
        internal string RamValue { get; private set; } = "8GB";
        internal string StorageValue { get; private set; } = "256GB SSD";
        internal string? GpuValue { get; private set; }
        internal bool HasWifiValue { get; private set; } = true;

        public Builder SetCpu(string cpu) { CpuValue = cpu; return this; }
        public Builder SetRam(string ram) { RamValue = ram; return this; }
        public Builder SetStorage(string storage) { StorageValue = storage; return this; }
        public Builder SetGpu(string gpu) { GpuValue = gpu; return this; }
        public Builder SetWifi(bool hasWifi) { HasWifiValue = hasWifi; return this; }

        public Computer Build() => new(this);
    }
}
