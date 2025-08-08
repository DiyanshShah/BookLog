from django.db import models

# Create your models here.
class Author(models.Model):
    name = models.CharField(max_length=100)
    bio = models.TextField(blank=True)

    def __str__(self):
        return self.name

class Book(models.Model):
    title = models.CharField(max_length=200)
    publication_date = models.DateField()

    #Many to Many relation Between books and authors
    authors = models.ManyToManyField(Author, related_name = 'books')
    summary = models.TextField(blank=True)


    def __str__(self):
        return self.title