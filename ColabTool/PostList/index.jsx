import React, { PropTypes } from 'react';

const PostList = ({ posts }) =>
  <div>{ JSON.stringify(posts) }</div>;

PostList.propTypes = {
  posts: PropTypes.arrayOf(
    PropTypes.shape({
      text: PropTypes.string,
    }),
  ),
};

PostList.defaultProps = {
  posts: [],
};

export default PostList;
