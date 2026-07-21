using System;
using NUnit.Framework;
using UserManagerLib;

namespace UserManagerLib.Tests
{
    // Exercise 8 (8. NUnit-Handson): Testing methods that throw exceptions,
    // plus the happy path.

    [TestFixture]
    public class UserTests
    {
        private User _user;

        [SetUp]
        public void Setup()
        {
            _user = new User();
        }

        [Test]
        public void ValidatePANCardNumber_ValidTenCharacterValue_ReturnsValid()
        {
            string actual = _user.ValidatePANCardNumber("ABCDE1234F");

            Assert.That(actual, Is.EqualTo("Valid"));
        }

        [TestCase(null)]
        [TestCase("")]
        public void ValidatePANCardNumber_NullOrEmpty_ThrowsNullReferenceException(string panCard)
        {
            Assert.That(() => _user.ValidatePANCardNumber(panCard), Throws.TypeOf<NullReferenceException>());
        }

        [TestCase("ABC123")]      // too short
        [TestCase("ABCDE12345F")] // too long
        public void ValidatePANCardNumber_WrongLength_ThrowsFormatException(string panCard)
        {
            Assert.That(() => _user.ValidatePANCardNumber(panCard), Throws.TypeOf<FormatException>());
        }

        [Test]
        public void CreateUser_ValidPanCard_DoesNotThrow()
        {
            var newUser = new User { PANCardNo = "ABCDE1234F" };

            Assert.That(() => _user.CreateUser(newUser), Throws.Nothing);
        }

        [Test]
        public void CreateUser_InvalidPanCard_ThrowsFormatException()
        {
            var newUser = new User { PANCardNo = "TOO_LONG_PAN" };

            Assert.That(() => _user.CreateUser(newUser), Throws.TypeOf<FormatException>());
        }
    }
}
