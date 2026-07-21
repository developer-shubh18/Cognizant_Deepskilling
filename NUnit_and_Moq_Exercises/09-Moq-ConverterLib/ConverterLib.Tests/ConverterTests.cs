using Moq;
using NUnit.Framework;
using ConverterLib;
using CurrencyConverterApp;

namespace ConverterLib.Tests
{
    // Exercise 9 (9. NUnit-Handson): Using Moq to isolate USDToEuro from the
    // external IDollarToEuroExchangeRateFeed dependency.

    [TestFixture]
    public class ConverterTests
    {
        private Mock<IDollarToEuroExchangeRateFeed> _mockRateFeed;
        private Converter _converter;

        [SetUp]
        public void Setup()
        {
            _mockRateFeed = new Mock<IDollarToEuroExchangeRateFeed>();
            _converter = new Converter(_mockRateFeed.Object);
        }

        [TestCase(1, 0.9, 0.9)]
        [TestCase(100, 0.9, 90)]
        [TestCase(0, 0.9, 0)]
        public void USDToEuro_GivenExchangeRate_ReturnsConvertedAmount(double dollars, double rate, double expected)
        {
            _mockRateFeed.Setup(feed => feed.GetActualUSDollarValue()).Returns(rate);

            double actual = _converter.USDToEuro(dollars);

            Assert.That(actual, Is.EqualTo(expected).Within(0.0001));
        }

        [Test]
        public void USDToEuro_CalledOnce_InvokesRateFeedExactlyOnce()
        {
            _mockRateFeed.Setup(feed => feed.GetActualUSDollarValue()).Returns(0.9);

            _converter.USDToEuro(50);

            _mockRateFeed.Verify(feed => feed.GetActualUSDollarValue(), Times.Once);
        }

        // These conversions don't depend on the mocked service at all.
        [TestCase(0, 273.15)]
        [TestCase(100, 373.15)]
        public void CelsiusToKelvin_GivenCelsius_ReturnsKelvin(double celsius, double expected)
        {
            double actual = _converter.CelsiusToKelvin(celsius);

            Assert.That(actual, Is.EqualTo(expected).Within(0.0001));
        }
    }
}
