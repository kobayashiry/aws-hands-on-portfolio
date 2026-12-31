import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  PutCommand,
  GetCommand,
  ScanCommand,
  DeleteCommand,
} from "@aws-sdk/lib-dynamodb";
import { randomUUID } from "node:crypto";

const doc = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const TABLE = process.env.TABLE_NAME;

const json = (statusCode, body) => ({
  statusCode,
  headers: { "content-type": "application/json" },
  body: JSON.stringify(body),
});

export const handler = async (event) => {
  const method = event.requestContext.http.method;
  const id = event.pathParameters?.id;

  try {
    if (method === "POST") {
      const input = JSON.parse(event.body ?? "{}");
      const item = {
        id: randomUUID(),
        name: input.name ?? "unnamed",
        createdAt: new Date().toISOString(),
      };
      await doc.send(new PutCommand({ TableName: TABLE, Item: item }));
      return json(201, item);
    }

    if (method === "GET" && !id) {
      const result = await doc.send(new ScanCommand({ TableName: TABLE }));
      return json(200, result.Items ?? []);
    }

    if (method === "GET" && id) {
      const result = await doc.send(
        new GetCommand({ TableName: TABLE, Key: { id } })
      );
      if (!result.Item) return json(404, { message: "not found" });
      return json(200, result.Item);
    }

    if (method === "PUT" && id) {
      const input = JSON.parse(event.body ?? "{}");
      const item = {
        id,
        name: input.name ?? "unnamed",
        createdAt: new Date().toISOString(),
      };
      await doc.send(new PutCommand({ TableName: TABLE, Item: item }));
      return json(200, item);
    }

    if (method === "DELETE" && id) {
      await doc.send(new DeleteCommand({ TableName: TABLE, Key: { id } }));
      return json(200, { deleted: id });
    }

    return json(405, { message: "method not allowed" });
  } catch (error) {
    console.error(error);
    return json(500, { message: "internal error" });
  }
};
