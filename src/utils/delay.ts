export const delay = (duration = 500) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, duration);
  });
