using Moq;
using NUnit.Framework;
using CustomerCommLib;

namespace CustomerCommLib.Tests
{
    // Exercise 10 (1. Moq-Handson, Task 1): Write testable code with Moq -
    // mock IMailSender so no real email is sent during the unit test.

    [TestFixture]
    public class CustomerCommTests
    {
        private Mock<IMailSender> _mockMailSender;
        private CustomerComm _customerComm;

        [SetUp]
        public void Setup()
        {
            _mockMailSender = new Mock<IMailSender>();

            // SendMail() should accept any two string arguments and always
            // return true.
            _mockMailSender
                .Setup(sender => sender.SendMail(It.IsAny<string>(), It.IsAny<string>()))
                .Returns(true);

            _customerComm = new CustomerComm(_mockMailSender.Object);
        }

        [Test]
        public void SendMailToCustomer_MockedMailSender_ReturnsTrue()
        {
            bool actual = _customerComm.SendMailToCustomer();

            Assert.That(actual, Is.True);
        }

        [Test]
        public void SendMailToCustomer_MockedMailSender_InvokesSendMailOnce()
        {
            _customerComm.SendMailToCustomer();

            _mockMailSender.Verify(
                sender => sender.SendMail(It.IsAny<string>(), It.IsAny<string>()),
                Times.Once);
        }
    }
}
