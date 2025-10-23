document.getElementById('ContactForm').addEventListener('submit',function(e)
{
    e.preventDefault();
    document.getElementById('formMessage').textContent="Thanks for reaching out to us!!";
    this.reset();
});