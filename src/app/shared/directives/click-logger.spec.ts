import { ClickLogger } from './click-logger';

describe('ClickLogger', () => {
  it('should create an instance', () => {
    const directive = new ClickLogger();
    expect(directive).toBeTruthy();
  });
});
