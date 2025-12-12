// Minimal mocked resources for demo
export const resources = [
  {
    id: "i-123",
    type: "ec2",
    env: "dev",
    costMonthly: 42.5,
    tags: { Owner: "team-a", Project: "alpha", Environment: "dev", CostCenter: "1100" }
  },
  {
    id: "db-456",
    type: "rds",
    env: "prod",
    costMonthly: 310.0,
    tags: { Owner: "", Project: "billing", Environment: "prod", CostCenter: "2201" } // missing Owner
  },
  {
    id: "s3-789",
    type: "s3",
    env: "test",
    costMonthly: 18.75,
    tags: { Owner: "team-b", Project: "research", Environment: "test", CostCenter: "1100", DataSensitivity: "internal" }
  }
];
