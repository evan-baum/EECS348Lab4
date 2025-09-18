CC=g++
CFLAGS=-c -Wall
OBJECTS = main.o isEven.o isOdd.o
all: prog

prog: $(OBJECTS)
	$(CC) $(OBJECTS) -o prog
	rm -rf *.o

%.o: %.c
	$(CC) $(CFLAGS) $<

clean:
	rm prog