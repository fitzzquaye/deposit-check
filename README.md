# Deposit Check

A small tool that shows how much of a freelance job you'd have to fund yourself before you start. Built for Zura Hack: Beta Edition, Fintech and payments track, December 2026.

## Try it

In this directory, run `python3 -m http.server 8000` and open `http://localhost:8000/`. No dependencies to install. Use `node test.mjs` to run the calculation tests.

Enter the quote, what you need to spend up front, and the deposit the client would pay. For a GH₵400 job with GH₵180 in costs and a GH₵100 deposit, you would have to put in GH₵80 yourself. A GH₵180 deposit covers those costs and leaves GH₵220 on the quote. If the entire quote can't cover the costs, the tool flags that instead of suggesting a deposit larger than the quote.

It calculates in integer pesewas, not decimal currency arithmetic. There are no accounts, trackers, stored amounts, or payment processing. Copying a message does not send it. The example uses fictional numbers.

## Tools and credits

HTML, CSS, JavaScript and browser APIs. New project code written during the event with AI coding assistance from Instinct. No third-party libraries, payment providers, or client records used.
