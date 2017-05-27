import React from 'react';
import { mount } from 'enzyme';
import TableCellStateless from './index';

describe('TableCell', () => {
  it('should toggle hovered prop when mouseEnter and mouseLeave are triggered', () => {
    const wrapper = mount(
      <TableCellStateless>
        <div />
      </TableCellStateless>,
    );
    const tableCell = wrapper
      .find(TableCellStateless);
    tableCell.simulate('mouseEnter');
    expect(tableCell.props().hovered)
      .toBe(true);
    tableCell.simulate('mouseLeave');
    expect(tableCell.props().hovered)
      .toBe(false);
  });
});
