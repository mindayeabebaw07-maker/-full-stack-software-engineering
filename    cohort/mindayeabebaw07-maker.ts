interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Mindaye Abebaw",
  location: "Machakos, Kenya",
  goals: [
    "Become a full-stack MERN developer",
    "Build real projects",
    "Get a tech job"
  ],
  githubUrl: "https://github.com/mindayeabebaw07-maker"
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}. My goals are: ${member.goals.join(", ")}.`;
}

console.log(introduce(member));