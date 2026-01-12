import React, { ComponentType } from 'react';

const WithContainer = <P extends object>(
  Component: ComponentType<P>,
): ComponentType<P> => {
  return (props: P) => (
    <>
      <Component {...props} />
    </>
  );
};

export default WithContainer;
