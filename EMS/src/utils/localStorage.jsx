
const employees = [
  {
    id: 1,
    firstName: "Amit",
    email: "e@e.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failedTask: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failedTask: false,
        taskTitle: "Fix login bug",
        taskDescription: "Resolve issue in login authentication",
        taskDate: "2026-04-13",
        taskCategory: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failedTask: false,
        taskTitle: "Update UI",
        taskDescription: "Improve dashboard UI design",
        taskDate: "2026-04-10",
        taskCategory: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failedTask: true,
        taskTitle: "API integration",
        taskDescription: "Integrate payment API",
        taskDate: "2026-04-11",
        taskCategory: "Backend"
      }
    ]
  },
  {
    id: 2,
    firstName: "Priya",
    email: "employee2@example.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failedTask: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failedTask: false
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failedTask: false
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failedTask: true
      }
    ]
  },
  {
    id: 3,
    firstName: "Rahul",
    email: "employee3@example.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failedTask: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failedTask: false
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failedTask: false
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failedTask: true
      }
    ]
  },
  {
    id: 4,
    firstName: "Sneha",
    email: "employee4@example.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failedTask: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failedTask: false
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failedTask: false
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failedTask: true
      }
    ]
  },
  {
    id: 5,
    firstName: "Rohit",
    email: "employee5@example.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failedTask: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failedTask: false
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failedTask: false
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failedTask: true
      }
    ]
  }
];



const admin = [
  {
    id: 1,
    email: "admin@example.com",
    password: "123"
  }
];


export const setLocalStorage =()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))

}

export const getLocalStorage=()=>{
  const employees=JSON.parse(localStorage.getItem('employees'))
  const admin=JSON.parse(localStorage.getItem('admin'))
  
  return {employees,admin}


}