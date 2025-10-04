import SpinningWheel from '../SpinningWheel';

export default function SpinningWheelExample() {
  const values = [-9, -6, -3, -1, 1, 3, 6, 9];
  
  return <SpinningWheel values={values} rotation={0} />;
}
