import { PutCommand } from '@aws-sdk/lib-dynamodb';
import { APIGatewayProxyWebsocketEventV2 } from 'aws-lambda';
import { env } from '../config/env';
import { dynamoClient } from '../clients/dynamoClient';

export class ConnectController {
  static async handle(event: APIGatewayProxyWebsocketEventV2) {
    const { connectionId, connectedAt } = event.requestContext;

    const command = new PutCommand({
      TableName: env.connectionsTable,
      Item: {
        connectionId,
        connectedAt,
      }
    });

    await dynamoClient.send(command);
  }
}
