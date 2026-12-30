import { SSMClient, GetParameterCommand } from "@aws-sdk/client-ssm";

const ssm = new SSMClient({});

export const handler = async (event) => {
  console.log("event:", JSON.stringify(event));

  if (event?.fail) {
    throw new Error("intentional failure for alarm test");
  }

  const result = await ssm.send(
    new GetParameterCommand({ Name: process.env.PARAMETER_NAME })
  );

  return {
    message: "ok",
    config: result.Parameter.Value,
  };
};
