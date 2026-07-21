using System;
using NUnit.Framework;
using UtilLib;

namespace UtilLib.Tests
{
    // Exercise 3 (3. NUnit-Handson): Custom attributes for UrlHostNameParser.
    // Two execution paths: valid http/https url, and any other protocol (throws).

    [TestFixture]
    public class UrlHostNameParserTests
    {
        private UrlHostNameParser _parser;

        [OneTimeSetUp]
        public void OneTimeSetup()
        {
            _parser = new UrlHostNameParser();
        }

        [TestCase("http://www.google.com/search", "www.google.com")]
        [TestCase("https://cognizant.com", "cognizant.com")]
        public void ParseHostName_ValidHttpOrHttpsUrl_ReturnsHostName(string url, string expectedHostName)
        {
            string actual = _parser.ParseHostName(url);

            Assert.That(actual, Is.EqualTo(expectedHostName));
        }

        [TestCase("ftp://files.example.com")]
        [TestCase("mailto://someone@example.com")]
        public void ParseHostName_NonHttpProtocol_ThrowsFormatException(string url)
        {
            Assert.That(() => _parser.ParseHostName(url), Throws.TypeOf<FormatException>());
        }
    }
}
