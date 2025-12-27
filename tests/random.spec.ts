import { test } from '@playwright/test';

const failureRate = 0.8;

function maybeFail(name: string) {
  if (Math.random() < failureRate) {
    throw new Error(`Random failure: ${name}`);
  }
}

test('random failure 1', () => {
  maybeFail('test-1');
});

test('random failure 2', () => {
  maybeFail('test-2');
});

test('random failure 3', () => {
  maybeFail('test-3');
});

test('random failure 4', () => {
  maybeFail('test-4');
});

test('random failure 5', () => {
  maybeFail('test-5');
});
