import dayjs from 'dayjs';

export const getDateRange = filterValue => {
  const now = dayjs();
  const today = dayjs();
  let startDate, endDate;

  switch (filterValue) {
    case 'last30days':
      startDate = dayjs().subtract(30, 'days').format('YYYY-MM-DD');
      endDate = dayjs().format('YYYY-MM-DD');
      break;

    case 'yesterday':
      startDate = dayjs().subtract(1, 'days').format('YYYY-MM-DD');
      endDate = dayjs().subtract(1, 'days').format('YYYY-MM-DD');
      break;

    case 'last7days':
      startDate = dayjs().subtract(7, 'days').format('YYYY-MM-DD');
      endDate = dayjs().format('YYYY-MM-DD');
      break;

    case 'currentMonth':
      startDate = dayjs().startOf('month').format('YYYY-MM-DD');
      endDate = dayjs().format('YYYY-MM-DD');
      break;

    case 'lastMonth':
      startDate = dayjs()
        .subtract(1, 'month')
        .startOf('month')
        .format('YYYY-MM-DD');
      endDate = dayjs()
        .subtract(1, 'month')
        .endOf('month')
        .format('YYYY-MM-DD');
      break;

    case 'currentYear':
      startDate = dayjs().startOf('year').format('YYYY-MM-DD');
      endDate = dayjs().format('YYYY-MM-DD');
      break;

    case 'lastYear':
      startDate = dayjs()
        .subtract(1, 'year')
        .startOf('year')
        .format('YYYY-MM-DD');
      endDate = dayjs().subtract(1, 'year').endOf('year').format('YYYY-MM-DD');
      break;

    default:
      return {startDate: null, endDate: null};
  }

  return {startDate, endDate};
};
