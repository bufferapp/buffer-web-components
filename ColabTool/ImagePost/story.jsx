import React from 'react';
import {
  storiesOf,
  action,
} from '@kadira/storybook';
import ImagePost from './index';

storiesOf('ImagePost')
  .add('default', () => (
    <ImagePost
      imageSrc={'https://cdn-images-1.medium.com/max/2000/1*1Kua7bNJfvLlTxWqgxVKfw.jpeg'}
      links={[{
        rawString: 'http://buff.ly/1LTbUqv',
        displayString: 'http://buff.ly/1LTbUqv',
        url: 'https://austinstartups.com/what-is-a-product-designer-who-cares-eb38fc7afa7b#.i3r34a75x',
        indices: [74, 96],
      }]}
      profile={{
        name: 'Ash',
        avatarUrl: 'https://buffer-uploads.s3.amazonaws.com/510521020a19000b6a00001e/a476fed03b1de4e06563d6063d7d3ee0.jpg',
        email: 'ash@buffer.com',
      }}
      text={'What is a Product Designer? An awesome story by @jgadapee over on Medium! http://buff.ly/1LTbUqv'}
      onApproveClick={action('approve-click')}
      onCancelConfirmClick={action('cancel-confirm-click')}
      onDeleteClick={action('delete-click')}
      onDeleteConfirmClick={action('delete-confirm-click')}
      onEditClick={action('edit-click')}
    />
  ))
  .add('manager', () => (
    <ImagePost
      imageSrc={'https://cdn-images-1.medium.com/max/2000/1*1Kua7bNJfvLlTxWqgxVKfw.jpeg'}
      links={[{
        rawString: 'http://buff.ly/1LTbUqv',
        displayString: 'http://buff.ly/1LTbUqv',
        url: 'https://austinstartups.com/what-is-a-product-designer-who-cares-eb38fc7afa7b#.i3r34a75x',
        indices: [74, 96],
      }]}
      profile={{
        name: 'Ash',
        avatarUrl: 'https://buffer-uploads.s3.amazonaws.com/510521020a19000b6a00001e/a476fed03b1de4e06563d6063d7d3ee0.jpg',
        email: 'ash@buffer.com',
      }}
      text={'What is a Product Designer? An awesome story by @jgadapee over on Medium! http://buff.ly/1LTbUqv'}
      onApproveClick={action('approve-click')}
      onCancelConfirmClick={action('cancel-confirm-click')}
      onDeleteClick={action('delete-click')}
      onDeleteConfirmClick={action('delete-confirm-click')}
      onEditClick={action('edit-click')}
      manager
    />
  ))
  .add('isHovering', () => (
    <ImagePost
      imageSrc={'https://cdn-images-1.medium.com/max/2000/1*1Kua7bNJfvLlTxWqgxVKfw.jpeg'}
      links={[{
        rawString: 'http://buff.ly/1LTbUqv',
        displayString: 'http://buff.ly/1LTbUqv',
        url: 'https://austinstartups.com/what-is-a-product-designer-who-cares-eb38fc7afa7b#.i3r34a75x',
        indices: [74, 96],
      }]}
      profile={{
        name: 'Ash',
        avatarUrl: 'https://buffer-uploads.s3.amazonaws.com/510521020a19000b6a00001e/a476fed03b1de4e06563d6063d7d3ee0.jpg',
        email: 'ash@buffer.com',
      }}
      text={'What is a Product Designer? An awesome story by @jgadapee over on Medium! http://buff.ly/1LTbUqv'}
      onApproveClick={action('approve-click')}
      onCancelConfirmClick={action('cancel-confirm-click')}
      onDeleteClick={action('delete-click')}
      onDeleteConfirmClick={action('delete-confirm-click')}
      onEditClick={action('edit-click')}
      isHovering
    />
  ))
  .add('isConfirmingDelete', () => (
    <ImagePost
      imageSrc={'https://cdn-images-1.medium.com/max/2000/1*1Kua7bNJfvLlTxWqgxVKfw.jpeg'}
      links={[{
        rawString: 'http://buff.ly/1LTbUqv',
        displayString: 'http://buff.ly/1LTbUqv',
        url: 'https://austinstartups.com/what-is-a-product-designer-who-cares-eb38fc7afa7b#.i3r34a75x',
        indices: [74, 96],
      }]}
      profile={{
        name: 'Ash',
        avatarUrl: 'https://buffer-uploads.s3.amazonaws.com/510521020a19000b6a00001e/a476fed03b1de4e06563d6063d7d3ee0.jpg',
        email: 'ash@buffer.com',
      }}
      text={'What is a Product Designer? An awesome story by @jgadapee over on Medium! http://buff.ly/1LTbUqv'}
      onApproveClick={action('approve-click')}
      onCancelConfirmClick={action('cancel-confirm-click')}
      onDeleteClick={action('delete-click')}
      onDeleteConfirmClick={action('delete-confirm-click')}
      onEditClick={action('edit-click')}
      isConfirmingDelete
    />
  ));
