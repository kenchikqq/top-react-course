import { Employee } from '../081-PrimeComponentsProps/081-PrimeComponentsProps';

const PrimeComponentsChild = () => {
  const surname = 'Котов';
  const name = 'Максим';
  const patronymic = 'Сергеевич';
  const salary = 60000;

  return (
    <Employee
      surname={surname}
      name={name}
      patronymic={patronymic}
      salary={salary}
    />
  );
};

export default PrimeComponentsChild;
