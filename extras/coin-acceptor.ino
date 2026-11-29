/*
  PAYPHONEAOKE — coin acceptor -> "keyboard key" bridge. Untested sketch.
  Board: Arduino Leonardo / Pro Micro (ATmega32U4, can act as a USB keyboard).
  Coin acceptor: CH-926 style multi-coin acceptor, programmed so a £1 coin = 1 pulse
  (12V supply for the acceptor; its COIN signal line to pin 2 via the board's pull-up).
  Plug the Arduino into the iPhone (Lightning-to-USB 3 Camera Adapter, which also
  passes power) and set COIN_KEY: "F9" in config.js. Each £1 coin "presses" F9 and
  the app adds 1 credit. The same trick works for the decorative keypad: wire the
  buttons to pins and send '0'-'9', '*', '#' — the app already listens for them.
*/
#include <Keyboard.h>
const int COIN_PIN = 2;
volatile unsigned long pulses = 0, lastPulse = 0;
void onPulse() { pulses++; lastPulse = millis(); }
void setup() {
  pinMode(COIN_PIN, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(COIN_PIN), onPulse, FALLING);
  Keyboard.begin();
}
void loop() {
  if (pulses > 0 && millis() - lastPulse > 300) {   // pulse train finished
    noInterrupts(); unsigned long n = pulses; pulses = 0; interrupts();
    for (unsigned long i = 0; i < n; i++) {           // 1 pulse = £1 = 1 credit
      Keyboard.press(KEY_F9); delay(40); Keyboard.releaseAll(); delay(120);
    }
  }
}
