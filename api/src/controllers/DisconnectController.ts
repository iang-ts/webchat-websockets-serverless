import { DeleteCommand } from '@aws-sdk/lib-dynamodb';
import { APIGatewayProxyWebsocketEventV2 } from 'aws-lambda';
import { env } from '../config/env';
import { dynamoClient } from '../clients/dynamoClient';

export class DisconnectController {
  static async handle(event: APIGatewayProxyWebsocketEventV2) {
    const { connectionId } = event.requestContext;

    const command = new DeleteCommand({
      TableName: env.connectionsTable,
      Key: {
        connectionId
      },
    });

    await dynamoClient.send(command);
  }
}
