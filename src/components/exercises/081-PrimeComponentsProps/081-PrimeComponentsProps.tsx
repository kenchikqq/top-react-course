type EmployeeProps = {
  surname: string;
  name: string;
  patronymic: string;
  salary: number;
};
export const Employee = ({
  surname,
  name,
  patronymic,
  salary,
}: EmployeeProps) => {
  return (
    <p>
      {surname} {name} {patronymic} — {salary} руб.
    </p>
  );
};

const PrimeComponentsProps = () => {
  return (
    <div>
      <Employee
        surname="Орлов"
        name="Илья"
        patronymic="Петрович"
        salary={65000}
      />
      <Employee
        surname="Белова"
        name="Анна"
        patronymic="Игоревна"
        salary={72000}
      />
      <Employee
        surname="Соколов"
        name="Денис"
        patronymic="Андреевич"
        salary={58000}
      />
    </div>
  );
};

export default PrimeComponentsProps;
